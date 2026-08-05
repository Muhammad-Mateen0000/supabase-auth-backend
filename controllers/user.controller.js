import { supabase, supabaseAdmin } from "../config/supabase.js";


// Signup

export const signup = async (req, res) => {
  try {

    const {
      first_name,
      last_name,
      country_code,
      phone,
      email,
      password,
    } = req.body;



    // Create Auth User

    const { data, error } =
      await supabase.auth.signUp({

        email,

        password,

        options: {

          data: {

            first_name,

            last_name,

            country_code,

            phone,

          },

        },

      });



    if (error) {

      return res.status(400).json({

        success: false,

        message: error.message,

      });

    }




    // Insert Profile Data

    const { error: profileError } =
      await supabaseAdmin
        .from("profiles")
        .insert({

          id: data.user.id,

          first_name,

          last_name,

          country_code,

          phone,

          email,

        });




    if (profileError) {

      return res.status(400).json({

        success: false,

        message: profileError.message,

      });

    }




    return res.status(201).json({

      success: true,

      message:
        "Account created successfully. Please verify your email.",


      user: {

        id: data.user.id,

        first_name,

        last_name,

        country_code,

        phone,

        email,

      },

    });



  } catch (error) {


    return res.status(500).json({

      success: false,

      message: "Internal Server Error",

      error: error.message,

    });


  }
};







// Login

export const login = async (req, res) => {

  try {


    const {
      email,
      password,
    } = req.body;



    const { data, error } =
      await supabase.auth.signInWithPassword({

        email,

        password,

      });





    if (error) {


      if (error.message === "Email not confirmed") {

        return res.status(401).json({

          success: false,

          message:
            "Please verify your email before logging in.",

        });

      }




      return res.status(401).json({

        success: false,

        message: error.message,

      });

    }






    const {
      data: profile,
      error: profileError,
    } =
      await supabaseAdmin
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();





    if (profileError) {

      return res.status(404).json({

        success: false,

        message: "User profile not found.",

      });

    }





    return res.status(200).json({

      success: true,

      message: "Login successful.",


      user: profile,


      session: {

        access_token:
          data.session.access_token,


        refresh_token:
          data.session.refresh_token,


        token_type:
          data.session.token_type,


        expires_in:
          data.session.expires_in,


        expires_at:
          data.session.expires_at,

      },

    });




  } catch (error) {


    return res.status(500).json({

      success: false,

      message: "Internal Server Error",

      error: error.message,

    });


  }

};







// Forgot Password

export const forgotPassword = async (req, res) => {

  try {


    const { email } = req.body;



    const { error } =
      await supabase.auth.resetPasswordForEmail(
        email,
        {
          redirectTo:
            "http://localhost:5173/reset-password",
        }
      );




    if (error) {

      return res.status(400).json({

        success: false,

        message: error.message,

      });

    }




    return res.status(200).json({

      success: true,

      message:
        "Password reset email has been sent. Please check your inbox.",

    });



  } catch (error) {


    return res.status(500).json({

      success: false,

      message: "Internal Server Error",

      error: error.message,

    });


  }

};







// Get Current User

export const getCurrentUser = async (req, res) => {

  try {


    const {
      data: profile,
      error,
    } =
      await supabaseAdmin
        .from("profiles")
        .select("*")
        .eq("id", req.user.id)
        .single();





    if (error) {

      return res.status(404).json({

        success: false,

        message: "User profile not found.",

      });

    }





    return res.status(200).json({

      success: true,

      user: profile,

    });



  } catch (error) {


    return res.status(500).json({

      success: false,

      message: "Internal Server Error",

      error: error.message,

    });


  }

};