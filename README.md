# Entra ID SPA and API Code Sample

[![Codacy Badge](https://api.codacy.com/project/badge/Grade/87203e565f6d4ded9299896cdd741cc1)](https://app.codacy.com/gh/gary-archer/oauth.websample.azure?utm_source=github.com&utm_medium=referral&utm_content=gary-archer/oauth.websample.azure&utm_campaign=Badge_Grade)

[![Known Vulnerabilities](https://snyk.io/test/github/gary-archer/oauth.websample.azure/badge.svg?targetFile=spa/package.json)](https://snyk.io/test/github/gary-archer/oauth.websample.azure?targetFile=spa/package.json)
[![Known Vulnerabilities](https://snyk.io/test/github/gary-archer/oauth.websample.azure/badge.svg?targetFile=api/package.json)](https://snyk.io/test/github/gary-archer/oauth.websample.azure?targetFile=api/package.json)

## Overview

An OAuth code sample that ports the [Updated SPA](https://github.com/gary-archer/oauth.websample2) to Microsoft Entra ID.  
The goal is to demonstrate code portability, where these features work the same regardless of the authorization server:  

- The SPA uses the code flow with a complete application lifecycle.
- The API combines claims-based authorization with finer-grained business permissions.
- The SPA and API use both OAuth user attributes and business user attributes.

## Views

The SPA is a simple UI with some basic navigation between views, to render fictional investment resources.

![SPA Views](./images/views.png)

## Local Development Quick Start

Run the code sample from a terminal on Linux, macOS or Windows (with Git bash).  
The SPA uses [Real World OAuth Development URLs](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/oauth-domain-setup.mdx) on a local computer.  

### Prerequisites

Your local computer must have the following tools:

- Node.js 26+
- OpenSSL 3+
- Docker and Docker Compose

### Administrator Setup

You must use admin permissions to configure infrastructure before you run the code.  
First, add DNS entries to your `/etc/hosts` file:

```bash
127.0.0.1 localhost www.authsamples-dev.com api.authsamples-dev.com
```

Then specify a secrets folder and create development certificates:

```bash
export SECRETS_FOLDER="$HOME/secrets"
mkdir -p "$SECRETS_FOLDER"
./certs/create.sh
```

Configure [HTTPS Browser Trust](https://github.com/gary-archer/oauth.blog/blob/master/public/posts/developer-ssl-setup.mdx#configure-operating-system-trust) for the SSL root certificate at the following location:

```text
./certs/authsamples-dev.ca.crt
```

If required, grant Node.js permissions to serve web static content on port 443.

```bash
sudo setcap 'cap_net_bind_service=+ep' $(which node)
```

### Run the Code

Then run the SPA and API, which does not require admin permissions.  
The script also runs an API gateway that exposes the API at *https://api.authsamples-dev.com:444/investments*.  

```bash
./start.sh
```

The system browser runs at *https://www.authsamples-dev.com* and I can sign in with my Entra ID accounts. 

### Free Resources

Run the following script to free resources after testing:

```bash
./teardown.sh
```

## Programming Languages

- The SPA and its views use vanilla TypeScript.
- The API uses Node.js and TypeScript.

## Further Information

- The [Entra ID SPA](https://github.com/gary-archer/oauth.blog/tree/master/public/posts/azure-active-directory-setup.mdx) posts explain the setup and OAuth integration.  
- The [Final React SPA](https://github.com/gary-archer/oauth.websample.final) code sample shows how to security harden the SPA.
