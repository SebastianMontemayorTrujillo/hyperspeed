#!/bin/sh
set -eu
cd "$(dirname "$0")"
python3 build.py
interface=$(/sbin/route -n get default | awk '/interface:/{print $2}')
ip=$(/usr/sbin/ipconfig getifaddr "$interface")
case "$ip" in
  192.168.*|10.*|172.1[6-9].*|172.2[0-9].*|172.3[0-1].*) ;;
  *) echo "Conecta la Mac a una red Wi-Fi privada."; exit 1 ;;
esac
echo "Abre http://$ip:49362/ en Safari del iPad. Para cerrar el servidor, presiona Control y C."
exec python3 -m http.server 49362 --bind "$ip" --directory dist/ipad
