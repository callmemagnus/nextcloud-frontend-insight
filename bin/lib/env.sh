# Sourced by bin/* scripts. Sets ROOT, NC_VERSION, PLAYWRIGHT_VERSION, HOST_IP.

ROOT=$(git rev-parse --show-toplevel)

# Same defaults as mise.toml, for runs where mise is not activated; the nc-*.sh helpers need these.
export MWB_NC_APP_NAME="${MWB_NC_APP_NAME:-frontend_insight}"
export MWB_NC_APP_DIR="${MWB_NC_APP_DIR:-$ROOT}"
export MWB_NC_APPS_ROOT="${MWB_NC_APPS_ROOT:-$(dirname "$MWB_NC_APP_DIR")}"

if test -z "$NC_VERSION"; then
    NC_VERSION=$(sed -n 's/.*max-version="\([^"]*\)".*/\1/p' "$ROOT/appinfo/info.xml")
    if test -z "$NC_VERSION"; then
        echo "ERROR: could not parse max-version from appinfo/info.xml" >&2
        exit 1
    fi
fi

if test -z "$HOST_IP"; then
    HOST_IP=$(ip route get 1 2>/dev/null | head -1 | cut -d' ' -f7)
    if test -z "$HOST_IP"; then
        echo "ERROR: could not detect host IP; set HOST_IP=<ip of the Nextcloud host>" >&2
        exit 1
    fi
fi
