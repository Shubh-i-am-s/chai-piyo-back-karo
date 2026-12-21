import multer from "multer";
import crypto from "crypto";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(16, function (err, raw) {
      if (err) return cb(err);
      cb(null, file.fieldname + "-" + raw.toString("hex"));
    });
  },
});

const upload = multer({ storage: storage });
//multer ka upload function storage se filename leta hai and local storage me jo save kiya filename wahi as a argument pass krdo claudinary ko
export default upload;
