cat << 'EOF' > ~/MK-CLOUD/frontend/src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "https://mk-cloud-production-b09f35f2.up.railway.app"
});

export default api;
EOF
