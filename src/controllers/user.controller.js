import asyncHandler from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { User } from "../models/user.model.js";
import uploadImageOnClaudinary from "../utils/cloudinary.js";

const userRegister = asyncHandler(async (req, res) => {
  // get user detals from request body
  //check for empty fields
  //check if the user already exists using either username or email
  //check if frontend send any files like avatar picture or cover photo
  //if yes then upload the files to cloudinary and get the url
  //create a new user in the database with the details and file urls(you can use User.create() method from mongoose)
  //remove password and accessToens from the user object before sending the response
  //check for user creation
  //retturn response

  const { username, email, password, fullname } = req.body;

  //type1
  // if( !username || !email || !password) {
  //   res.status(400);
  //   throw new ApiError("Please fill all the fields");
  // }

  //type2
  if ([username, email, password].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "Please fill all the fields");
  }

  const userExists = await User.findOne({
    $or: [{ username }, { email }],
  });

  if (userExists) {
    throw new ApiError(409, "User with email or username already exists");
  }

  const avatarLocalPath = req.files?.avatar[0]?.path;
  const coverPhotoLocalPath = req.files?.coverImage[0]?.path; //please tell me how multer is working here and how we are getting the files from the request object
  //ans:-1. Postman se /register route par username, email, password aur images bheji.
  // 2. Register route par controller se pehle Multer middleware execute hua.
  // 3. Multer ne route mein mention kiye gaye field names (avatar, coverPhoto) ki files receive ki.
  // 4. Multer ne images ko locally public/temp folder mein store kiya.
  // 5. Multer ne text data req.body mein aur uploaded files ki details req.files mein add ki.
  // 6. Controller ne req.files se locally stored images ka path access kiya.

  if (!avatarLocalPath) {
    throw new ApiError(400, "Avatar is required");
  }

  const avatarUrl = await uploadImageOnClaudinary(avatarLocalPath);
  const coverImageUrl = await uploadImageOnClaudinary(coverPhotoLocalPath);

  if (!avatarUrl) {
    throw new ApiError(400, "Failed to upload avatar image");
  }

  const user = await User.create({
    username: username.toLowerCase(),
    email,
    password,
    fullname,
    avatar: avatarUrl.url, //claudinary response object return kr rha hai aur usme url property hai jisme image ka url hai isliye hum avatarUrl?.url use kr rhe hai
    //agrr sirf avatarUrl likha to pura object aa jata aur url se sath
    coverImage: coverImageUrl.url || "", //agar coverImage nahi bheja to empty string set krdo
  });

  // Remove password and accessTokens from the user object before sending the response
  const createdUser = await User.findById(user._id).select(
    "-password -accessTokens"
  );

  if (!createdUser) {
    throw new ApiError(500, "Failed to create user");
  }

  return res.status(201).json(
    //jo res.status(201) hai ye postman me status code 201 bhejega aur json() method se response body bhejega
    new ApiResponse(201, "User registered successfully", createdUser)
  );
});

export { userRegister };
