import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { Link } from 'react-router-dom';
import { Divider, Typography, Stack, Button } from '@mui/material';
import { FaFileDownload, FaHistory } from "react-icons/fa";
import Edit from './Edit';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { addDownloadHistoryAPI } from '../services/allAPI';

function Preview({ userInput, finish, resumeId, setUserInput }) {
  const [downloadStatus, setDownloadStatus] = useState(false);

  const downloadCv = async () => {
    const input = document.getElementById("result");
    const canvas = await html2canvas(input, { scale: 2 });
    const imgUrl = canvas.toDataURL('image/png');

    const pdf = new jsPDF();
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();
    pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('resume.pdf');

    const localTimeDate = new Date();
    const timeStamp = `${localTimeDate.toLocaleDateString()}, ${localTimeDate.toLocaleTimeString()}`;

    try {
      const result = await addDownloadHistoryAPI({ ...userInput, imgUrl, timeStamp });
      console.log(result);
      setDownloadStatus(true);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      {userInput.personalDetails.name && (
        <div className="flex-column">
          {finish && (
            <div className="d-flex justify-content-end align-items-center">
              <button onClick={downloadCv} className="btn fs-3 text-primary"><FaFileDownload /></button>
              <Edit resumeId={resumeId} setupdateresume={setUserInput} />
              {downloadStatus && (
                <Link to={'/history'} className="btn fs-3 text-primary"><FaHistory /></Link>
              )}
              <Link to={'/resume-generator'} className="btn text-primary">BACK</Link>
            </div>
          )}

          <Box>
            <Paper elevation={7} id="result" sx={{ p: 3 }}>
              <Typography variant="h4" align="center">
                {userInput.personalDetails.name}
              </Typography>
              <Typography align="center" color="blue">
                {userInput.personalDetails.jobTitle}
              </Typography>
              <Typography align="center">
                {userInput.personalDetails.location} | {userInput.personalDetails.email} | {userInput.personalDetails.phone}
              </Typography>

              <Divider>Summary</Divider>
              <Typography align="center" mb={3}>{userInput.summary}</Typography>

              <Divider>Education</Divider>
              <Typography align="center" mb={2}>
                {userInput.education.course} | {userInput.education.Collage} | {userInput.education.university} | {userInput.education.year}
              </Typography>

              <Divider>Experience</Divider>
              <Typography align="center" mb={2}>
                {userInput.experience.job} | {userInput.experience.company} | {userInput.experience.duration}
              </Typography>

              <Divider>Skills</Divider>
              <Stack direction="row" spacing={2} flexWrap="wrap" justifyContent="center">
                {userInput.skills.map(skill => (
                  <Button variant="contained" key={skill}>{skill}</Button>
                ))}
              </Stack>
            </Paper>
          </Box>
        </div>
      )}
    </div>
  );
}

export default Preview;
