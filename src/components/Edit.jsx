import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import { FaEdit } from "react-icons/fa";
import { TextField } from '@mui/material';
import { RxCross1 } from "react-icons/rx";
import { editResumeAPI, getResumeAPI } from '../services/allAPI';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: "80vh",
  overflowY: "auto",
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit({ resumeId, setupdateresume }) {

  const [userInput, setUserInput] = React.useState({});
  const [open, setOpen] = React.useState(false);
  const [userSkill, setUserSkill] = React.useState("");

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // get existing resume details
  const getEditResumeDetails = async () => {
    try {
      const result = await getResumeAPI(resumeId);
      setUserInput(result?.data);
    } catch (err) {
      console.log(err);
    }
  };

  React.useEffect(() => {
    if (resumeId) getEditResumeDetails();
  }, [resumeId]);

  // add skill
  const addSkill = () => {
    if (!userSkill) return;
    if (userInput.skills?.includes(userSkill)) {
      alert("Skill already exists!");
    } else {
      setUserInput({
        ...userInput,
        skills: [...(userInput.skills || []), userSkill]
      });
    }
    setUserSkill("");
  };

  // remove skill
  const removeSkill = (skill) => {
    setUserInput({
      ...userInput,
      skills: userInput.skills?.filter(item => item !== skill)
    });
  };

  // update resume
  const handleUpdateResume = async () => {
    try {
      const result = await editResumeAPI(resumeId, userInput);
      setupdateresume(result?.data);
      swal("sucess","Resume Added","sucess")
      handleClose();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <button onClick={handleOpen} className="btn text-primary fs-2">
        <FaEdit />
      </button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={style}>
          <Typography variant="h6" component="h2">Edit Details</Typography>

          <Typography sx={{ mt: 2 }}>
            {/* Personal Details */}
            <h3>Personal Details</h3>
            <div className="d-flex row p-3">
              <TextField label="Full Name" variant="standard"
                value={userInput.personalDetails?.name || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  personalDetails: { ...userInput.personalDetails, name: e.target.value }
                })}
              />
              <TextField label="Job Title" variant="standard"
                value={userInput.personalDetails?.jobTitle || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  personalDetails: { ...userInput.personalDetails, jobTitle: e.target.value }
                })}
              />
              <TextField label="Location" variant="standard"
                value={userInput.personalDetails?.location || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  personalDetails: { ...userInput.personalDetails, location: e.target.value }
                })}
              />
            </div>

            {/* Contact Details */}
            <h3>Contact Details</h3>
            <div className="d-flex row p-3">
              <TextField label="Email" variant="standard"
                value={userInput.personalDetails?.email || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  personalDetails: { ...userInput.personalDetails, email: e.target.value }
                })}
              />
              <TextField label="Phone Number" variant="standard"
                value={userInput.personalDetails?.phone || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  personalDetails: { ...userInput.personalDetails, phone: e.target.value }
                })}
              />
              <TextField label="Github" variant="standard"
                value={userInput.personalDetails?.github || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  personalDetails: { ...userInput.personalDetails, github: e.target.value }
                })}
              />
              <TextField label="LinkedIn" variant="standard"
                value={userInput.personalDetails?.linkedIn || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  personalDetails: { ...userInput.personalDetails, linkedIn: e.target.value }
                })}
              />
              <TextField label="Portfolio" variant="standard"
                value={userInput.personalDetails?.portfolio || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  personalDetails: { ...userInput.personalDetails, portfolio: e.target.value }
                })}
              />
            </div>

            {/* Education */}
            <h3>Educational Details</h3>
            <div className="d-flex row p-3">
              <TextField label="Course" variant="standard"
                value={userInput.education?.course || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  education: { ...userInput.education, course: e.target.value }
                })}
              />
              <TextField label="College" variant="standard"
                value={userInput.education?.Collage || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  education: { ...userInput.education, Collage: e.target.value }
                })}
              />
              <TextField label="University" variant="standard"
                value={userInput.education?.university || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  education: { ...userInput.education, university: e.target.value }
                })}
              />
              <TextField label="Year" variant="standard"
                value={userInput.education?.year || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  education: { ...userInput.education, year: e.target.value }
                })}
              />
            </div>

            {/* Experience */}
            <h3>Professional Details</h3>
            <div className="d-flex row p-3">
              <TextField label="Job or Internship" variant="standard"
                value={userInput.experience?.job || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  experience: { ...userInput.experience, job: e.target.value }
                })}
              />
              <TextField label="Company" variant="standard"
                value={userInput.experience?.company || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  experience: { ...userInput.experience, company: e.target.value }
                })}
              />
              <TextField label="Location" variant="standard"
                value={userInput.experience?.location || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  experience: { ...userInput.experience, location: e.target.value }
                })}
              />
              <TextField label="Duration" variant="standard"
                value={userInput.experience?.duration || ""}
                onChange={e => setUserInput({
                  ...userInput,
                  experience: { ...userInput.experience, duration: e.target.value }
                })}
              />
            </div>

            {/* Skills */}
            <h3>Skills</h3>
            <div className="d-flex align-items-center justify-content-center">
              <TextField label="Add Skill" variant="standard"
                value={userSkill}
                onChange={e => setUserSkill(e.target.value)}
              />
              <Button onClick={addSkill} sx={{ mt: 2 }}>Add</Button>
            </div>

            <h5>Added Skills:</h5>
            <div className="d-flex flex-wrap">
              {userInput?.skills?.length > 0 &&
                userInput.skills.map(skill => (
                  <span key={skill} className="btn btn-primary m-2 d-flex align-items-center">
                    {skill}
                    <button className="btn text-light fs-6" onClick={() => removeSkill(skill)}>
                      <RxCross1 />
                    </button>
                  </span>
                ))}
            </div>

            {/* Summary */}
            <h3>Professional Summary</h3>
            <div className="d-flex row p-3">
              <TextField
                label="Write a short summary"
                multiline rows={4}
                variant="standard"
                value={userInput.summary || ""}
                onChange={e => setUserInput({ ...userInput, summary: e.target.value })}
              />
            </div>

            <Button onClick={handleUpdateResume}>Update</Button>
          </Typography>
        </Box>
      </Modal>
    </div>
  );
}

export default Edit;
