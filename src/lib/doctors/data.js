const API = process.env.NEXT_PUBLIC_API_URL;

/* ================= ALL DOCTORS ================= */
export const fetchDoctors = async (search = "") => {
  try {
    if (!API) {
      throw new Error("API URL is not configured");
    }

    const params = new URLSearchParams();

    if (search.trim()) {
      params.set("search", search.trim());
    }

    const query = params.toString();
    const url = `${API}/doctors${query ? `?${query}` : ""}`;

    const res = await fetch(url, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch doctors: ${res.status}`);
    }

    const data = await res.json();

    // Supports both array and object responses
    if (Array.isArray(data)) {
      return data;
    }

    if (Array.isArray(data.doctors)) {
      return data.doctors;
    }

    if (Array.isArray(data.data)) {
      return data.data;
    }

    return [];
  } catch (error) {
    console.error("fetchDoctors error:", error);
    return [];
  }
};

/* ================= APPOINTMENTS ================= */
export const fetchAppointments = async (email = "") => {
  try {
    if (!API) {
      throw new Error("API URL is not configured");
    }

    const params = new URLSearchParams();

    if (email.trim()) {
      params.set("email", email.trim());
    }

    const query = params.toString();

    const res = await fetch(
      `${API}/appointments${query ? `?${query}` : ""}`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch appointments");
    }

    return await res.json();
  } catch (error) {
    console.error("fetchAppointments error:", error);
    return [];
  }
};

/* ================= FEATURED DOCTORS ================= */
export const fetchFeaturedAppointment = async () => {
  try {
    if (!API) {
      throw new Error("API URL is not configured");
    }

    const res = await fetch(`${API}/doctors`, {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch featured doctors");
    }

    const data = await res.json();

    if (Array.isArray(data)) return data;
    if (Array.isArray(data.doctors)) return data.doctors;
    if (Array.isArray(data.data)) return data.data;

    return [];
  } catch (error) {
    console.error("fetchFeaturedAppointment error:", error);
    return [];
  }
};

/* ================= DOCTOR DETAILS ================= */
export const fetchDoctorDetails = async (id) => {
  try {
    if (!API || !id) {
      throw new Error("API URL or doctor ID is missing");
    }

    const res = await fetch(
      `${API}/doctors/${encodeURIComponent(id)}`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch doctor details");
    }

    return await res.json();
  } catch (error) {
    console.error("fetchDoctorDetails error:", error);
    return null;
  }
};
