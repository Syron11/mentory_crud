
export default class ApiClient {
  constructor(config = {}) {
    this.baseURL = config.baseURL || "";

    this.headers = {
      "Content-Type": "application/json",
      ...(config.headers || {}),
    };

    this.timeout = config.timeout || 10000;
  }

  async request(endpoint, options = {}) {
    const url = this.baseURL + endpoint;

    const controller = new AbortController();
    const timeout = options.timeout || this.timeout;

    const timeoutId = setTimeout(() => {
      controller.abort();
    }, timeout);

    const fetchConfig = {
      method: options.method || "GET",
      headers: {
        ...this.headers,
        ...(options.headers || {}),
      },
      signal: controller.signal,
    };

    if (options.body) {
      fetchConfig.body =
        typeof options.body === "string"
          ? options.body
          : JSON.stringify(options.body);
    }

    try {
      const response = await fetch(url, fetchConfig);

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}`);
      }

      const type = response.headers.get("content-type");

      if (type && type.includes("application/json")) {
        return await response.json();
      }

      return await response.text();
    } catch (error) {
      if (error.name === "AbortError") {
        throw new Error("Request timeout");
      }
      throw error;
    }
  }


  post(endpoint, data, config = {}) {
    return this.request(endpoint, {
      method: "POST",
      body: data,
      ...config,
    });
  }

  get(endpoint, config = {}) {
    return this.request(endpoint, {
      method: "GET",
      ...config,
    });
  }

  getById(endpoint, id, config = {}) {
    return this.request(`${endpoint}/${id}`, {
      method: "GET",
      ...config,
    });
  }

  put(endpoint, id, data, config = {}) {
    return this.request(`${endpoint}/${id}`, {
      method: "PUT",
      body: data,
      ...config,
    });
  }

  patch(endpoint, id, data, config = {}) {
    return this.request(`${endpoint}/${id}`, {
      method: "PATCH",
      body: data,
      ...config,
    });
  }

  delete(endpoint, id, config = {}) {
    return this.request(`${endpoint}/${id}`, {
      method: "DELETE",
      ...config,
    });
  }
}
