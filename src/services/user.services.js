import { user, tokens } from "../schema/index.js";
import { random_id } from "../utils/index.js";
import { generate_tokens, generate_access_tokens } from "./jwt.services.js";
import { config } from "../config/index.js";
import jwt from "jsonwebtoken";
import argon2 from "argon2";

// REGISTRATION

export const registration_process = async (data) => {
  try {
    const { user_name, email, password } = data;
    const user_id = random_id("user");
    const existing_user = await user.findOne({ email: email });
    if (existing_user) {
      return { status: 0, message: "Email alreay exists" };
    }
    const existing_id = await user.findOne({ user_id: user_id });

    if (existing_id) {
      return {
        status: 0,
        message: "User ID already exists",
      };
    }
    const stored_password = await argon2.hash(password, {
      type: argon2.argon2id,
    });
    const response = await user.create({
      user_id,
      user_name,
      email,
      password: stored_password,
    });

    return {
      status: 1,
      message: "Registration suceessfull",
      data: {
        user_id: response.user_id,
        user_name: response.user_name,
        email: response.email,
      },
    };
  } catch (error) {
    console.error(error.message);
    return { status: 0, message: "Registration failed" };
  }
};

// LOGIN

export const login_process = async (data) => {
  try {
    const { email, password } = data;

    const existing_user_login = await user.findOne({
      email: email,
    });

    if (!existing_user_login) {
      return {
        status: 0,
        message: "Invalid email or password",
      };
    }

    const isMatch = await argon2.verify(existing_user_login.password, password);

    if (!isMatch) {
      return {
        status: 0,
        message: "Invalid email or password",
      };
    }

    await tokens.deleteMany({ user_id: existing_user_login.user_id });

    const generated_tokens = generate_tokens({
      user_id: existing_user_login.user_id,
    });

    if (!generated_tokens.status) {
      return {
        status: 0,
        message: "Token generation failed",
      };
    }
    const expires_at = new Date(Date.now() +  7 * 24 * 60 *60 * 1000);
    
    const response = await tokens.create({
      user_id: existing_user_login.user_id,
      access_token: generated_tokens.data.access_token,
      refresh_token: generated_tokens.data.refresh_token,
      expires_at: expires_at,
    });

    return {
      status: 1,
      message: "Login successful",
      data: {
        user_id: existing_user_login.user_id,
        user_name: existing_user_login.user_name,
        email: existing_user_login.email,
        access_token: response.access_token,
        refresh_token: response.refresh_token,
        expires_at: expires_at
      },
    };
  } catch (error) {
    console.error(error);
    return {
      status: 0,
      message: "Login failed",
    };
  }
};

// LOGOUT

export const logout_process = async (data) => {
  try {
    const { user_id, access_token } = data;

    const existing_user_logout = await tokens.findOne({
      user_id: user_id,
    });

    if (!existing_user_logout) {
      return {
        status: 0,
        message: "Unathorized",
      };
    }

    if (existing_user_logout.access_token !== access_token) {
      return {
        status: 0,
        message: "Unauthorized",
      };
    }

    await tokens.deleteOne({
      user_id: user_id,
    });

    return {
      status: 1,
      message: "Logout successful",
    };
  } catch (error) {
    console.error(error.message);
    return {
      status: 0,
      message: "Unauthorized",
    };
  }
};

// DURING REFRESH TOKEN , CREATING NEW ACCESS TOKEN.

export const new_access_token = async (data) => {
  try {
    const { user_id } = data;

    const new_access = generate_access_tokens({
      user_id: user_id,
    });

    return {
      status: 1,
      message: "New access token generated successfully",
      data: {
        new_access: new_access,
      },
    };
  } catch (error) {
    console.error(error.message);

    return {
      status: 0,
      message: "Unable to generate access token",
    };
  }
};
