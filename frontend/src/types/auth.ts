export interface RegisterPayload {
  nombre_completo: string;
  correo_electronico: string;
  iglesia_o_congregacion: string;
  telefono: string;
  direccion: string;
  contrasena: string;
  confirmar_contrasena: string;
}

export interface LoginPayload {
  correo_electronico: string;
  contrasena: string;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
}
