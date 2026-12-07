# AGENDA PETS — INFRASTRUCTURE EVOLUTION & LIVE HOST TOPOLOGY

> **Fecha de Verificación**: 2026-11-01  
> **Host**: Estación de Trabajo Linux/Windows (Intel Core i5-14600KF, 20 vCPUs, 14GB RAM asignada a WSL2)

---

## 1. Clasificación Exacta de la Infraestructura

AgendaPets **NO** es una aplicación 100% cloud ni un homelab monolítico básico. Se clasifica formalmente como una:

> **Arquitectura Híbrida Autoalojada con Borde Serverless (Hybrid Self-Hosted Edge Architecture)**

- **Frontend:** Alojado y distribuido globalmente en CDNs mediante **Firebase Hosting** (`agendapets.web.app` y `agenda-pets.web.app`).
- **Borde de Seguridad & DNS:** **Cloudflare Zero Trust** (Anycast DNS, terminación TLS 1.3, mitigación DDoS L3/L4/L7).
- **Ingreso de Red (Ingress):** **Cloudflare Named Tunnel** (`proovian-cloudflared-edge`) ejecutando sobre protocolo QUIC (HTTP/3 sobre UDP) que inicia conexiones únicamente salientes hacia los PoPs de Cloudflare en Bogotá (`bog04`) y Miami (`mia08`).
- **Cómputo Backend:** Contenedores Docker sobre el daemon de Linux en **Ubuntu 26.04 LTS (WSL2 con systemd)** en la máquina personal del propietario.
- **Base de Datos:** Instancia relacional serverless administrada en **Neon Cloud** (PostgreSQL 16) con conexiones JDBC bajo cifrado forzado SSL.

---

## 2. Topología de Red de Extremo a Extremo

```mermaid
flowchart TB
    subgraph ClientEdge ["Navegadores & Clientes Externos"]
        User["Usuario / Cliente"]
    end

    subgraph CloudflareEdge ["Red Global Cloudflare Zero Trust"]
        CF_DNS["DNS Anycast (proovian.dpdns.org)"]
        CF_Proxy["Proxy TLS 1.3"]
        CF_Tunnel_Edge["Cloudflare Tunnel Edge Controller"]
        CF_DNS --> CF_Proxy --> CF_Tunnel_Edge
    end

    subgraph HostPC ["Estación de Trabajo Personal (Ubuntu WSL2 / systemd)"]
        RunnerService["systemd service: actions.runner (agenda-pets-pc)"]
        
        subgraph DockerEngine ["Docker Daemon Subsystem"]
            subgraph BridgeNet ["Docker Network: proovian_edge (172.18.0.0/16)"]
                CloudflaredCont["proovian-cloudflared-edge (172.18.0.4)"]
                AgendaPetsCont["agendapets-api (172.18.0.6:8080)"]
                OtherConts["Otras APIs: medic-auditor, retailmind, miayudatics"]
                
                CloudflaredCont -->|"HTTP Interno (DNS Docker)"| AgendaPetsCont
                CloudflaredCont -.-> OtherConts
            end
            
            HostPort["127.0.0.1:8080 (Loopback Only)"]
            AgendaPetsCont --- HostPort
        end
    end

    subgraph ExternalCloud ["Servicios en la Nube"]
        NeonDB[("Neon Cloud PostgreSQL 16")]
        FirebaseHost["Firebase Hosting (Frontend CDN)"]
    end

    User -->|"Accede a UI"| FirebaseHost
    User -->|"Peticiones API"| CF_DNS
    CF_Tunnel_Edge <==>|"Túnel QUIC Saliente (UDP 7844)"| CloudflaredCont
    AgendaPetsCont -->|"Pool HikariCP (TLS)"| NeonDB
    RunnerService -->|"Despliegue local atómico"| AgendaPetsCont
```

---

## 3. Aislamiento Multi-Servicio en el Host Compartido

El host personal de Juan Carlos alberga 4 microservicios en contenedores Docker activos. Para evitar que el despliegue de AgendaPets interrumpa los otros servicios:

1. **Uso de Red Externa:** Todos los contenedores se enlazan a la red bridge `proovian_edge`.
2. **Prohibición de Comandos Destructivos:** Los scripts tienen estrictamente prohibido usar `docker compose down`, `docker rm` o `docker system prune`, los cuales tumbarían `miayudatics-api` o `proovian-cloudflared-edge`.
3. **Recreación Granular de Servicios:** El script de despliegue invoca específicamente:
   ```bash
   docker compose -p server -f apps/server/compose.prod.yml up -d --build --no-deps api
   ```
   Esto asegura que el Docker Daemon solo compile y reemplace el contenedor `agendapets-api`.

