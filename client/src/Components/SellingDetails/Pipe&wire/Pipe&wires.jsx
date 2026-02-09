// import React, { useState, useEffect } from "react";
// import {
//   Form,
//   Input,
//   Select,
//   Button,
//   Upload,
//   Typography,
//   Modal,
//   Row,
//   Col,
// } from "antd";
// import { UploadOutlined } from "@ant-design/icons";
// import axios from "axios";
// import Snackbar from "@mui/material/Snackbar";
// import Alert from "@mui/material/Alert";
// import config from "../../../config";
// import Navbar from "../../Navbar/Navbar";
// import Footer from "../../Footer/Footer";

// const { Title } = Typography;
// const { Option } = Select;

// const Pipe_wires = () => {
//   const [form] = Form.useForm();

//   const [formData, setFormData] = useState({
//     userId: "",
//     name: "",
//     email: "",
//     phoneNumber: "",
//     Type: "Pipes",
//     pipeType: "Metalic Pipe",
//     pipeBrand: "",
//     pipeDiameter: "",
//     pipeLength: "",
//     wireBrand: "",
//     wireType: "Electrical Wire",
//     wireDiameter: "",
//     wireLength: "",
//     quantity: "1 Piece",
//     price: "",
//     images: [],
//     description: "",
//     selectedStateId: "",
//     selectedStateName: "",
//     selectedDistrictId: "",
//     selectedDistrictName: "",
//     selectedCityId: "",
//     selectedCityName: "",
//   });

//   const [fileList, setFileList] = useState([]);
//   const [previewImage, setPreviewImage] = useState("");
//   const [previewVisible, setPreviewVisible] = useState(false);
//   const [previewTitle, setPreviewTitle] = useState("");

//   const [snackbarOpen, setSnackbarOpen] = useState(false);
//   const [snackbarMessage, setSnackbarMessage] = useState("");
//   const [snackbarSeverity, setSnackbarSeverity] = useState("success");

//   const [states, setStates] = useState([]);
//   const [districts, setDistricts] = useState([]);
//   const [cities, setCities] = useState([]);

//   useEffect(() => {
//     const authToken = localStorage.getItem("authToken");
  
//     if (authToken) {
//       axios
//         .get(`${config.apiURL}/api/getprofile`, {
//           headers: {
//             Authorization: `Bearer ${authToken}`,
//           },
//         })
//         .then((response) => {
//           const { _id, username, email, phoneNumber } = response.data;
//           form.setFieldsValue({
//             userId: _id,
//             name: username,
//             email,
//             phoneNumber,
//           });
  
//           console.log("User profile fetched:", response.data); 
//           setFormData((prevData) => ({
//             ...prevData,
//             userId: _id,
//             name: username,
//             email,
//             phoneNumber,
//           }));
//         })
//         .catch((error) => {
//           console.error("Error fetching user data:", error);
//         });
//     }
//   }, [form]);
  
//   useEffect(() => {
//     const fetchStates = async () => {
//       try {
//         const response = await fetch(`${config.apiURL}/api/states`);
//         const data = await response.json();
//         if (Array.isArray(data)) {
//           setStates(
//             data.map((state) => ({
//               id: state.geonameId,
//               name: state.name,
//             }))
//           );
//         }
//       } catch (error) {
//         console.error("Failed to fetch states:", error);
//       }
//     };
//     fetchStates();
//   }, []);
//   useEffect(() => {
//     if (formData.selectedStateId) {
//       const fetchDistricts = async () => {
//         try {
//           const response = await fetch(
//             `${config.apiURL}/api/districts?stateGeonameId=${formData.selectedStateId}`
//           );
//           const data = await response.json();
//           if (Array.isArray(data)) {
//             setDistricts(
//               data.map((district) => ({
//                 id: district.geonameId,
//                 name: district.name,
//               }))
//             );
//           }
//           setCities([]); 
//         } catch (error) {
//           console.error("Failed to fetch districts:", error);
//         }
//       };
//       fetchDistricts();
//     }
//   }, [formData.selectedStateId]);
  
//   useEffect(() => {
//     if (formData.selectedDistrictId) {
//       const fetchCities = async () => {
//         try {
//           const response = await fetch(
//             `${config.apiURL}/api/cities?districtGeonameId=${formData.selectedDistrictId}`
//           );
//           const data = await response.json();
//           if (Array.isArray(data)) {
//             setCities(
//               data.map((city) => ({
//                 id: city.geonameId,
//                 name: city.name,
//               }))
//             );
//           }
//         } catch (error) {
//           console.error("Failed to fetch cities:", error);
//         }
//       };
//       fetchCities();
//     }
//   }, [formData.selectedDistrictId]);

//   const handleSnackbarClose = () => {
//     setSnackbarOpen(false);
//   };

//   const handleChange = (changedValues) => {
//     setFormData((prevData) => ({
//       ...prevData,
//       ...changedValues,
//     }));
//   };

//   const handleUploadChange = ({ fileList }) => {
//     setFileList(fileList);
//     setFormData((prevData) => ({
//       ...prevData,
//       images: fileList.map((file) => file.originFileObj),
//     }));
//   };

//   const handlePreview = async (file) => {
//     if (!file.url && !file.preview) {
//       file.preview = await getBase64(file.originFileObj);
//     }

//     setPreviewImage(file.url || file.preview);
//     setPreviewVisible(true);
//     setPreviewTitle(
//       file.name || file.url.substring(file.url.lastIndexOf("/") + 1)
//     );
//   };

//   const handleSubmit = async () => {
//     // Default values for formData
//     const defaultFormData = {
//       pipeDiameter: "",
//       pipeLength: "",
//       wireDiameter: "",
//       wireLength: "",
//       quantity: "",
//       price: "",
//       images: [],
//       description: "",
//       Type: "",  // Ensure Type is included
//     };
  
//     // Collect form data and ensure units are properly formatted
//     let updatedPipeDiameter = formData.pipeDiameter;
//     let updatedPipeLength = formData.pipeLength;
//     let updatedWireDiameter = formData.wireDiameter;
//     let updatedWireLength = formData.wireLength;
  
//     // Ensure proper units for pipe diameter and wire diameter
//     if (!updatedPipeDiameter.endsWith("Inch")) {
//       updatedPipeDiameter = `${updatedPipeDiameter} Inch`;
//     }
//     if (!updatedPipeLength.endsWith("Meter")) {
//       updatedPipeLength = `${updatedPipeLength} Meter`;
//     }
//     if (!updatedWireDiameter.endsWith("mm")) {
//       updatedWireDiameter = `${updatedWireDiameter} mm`;
//     }
//     if (!updatedWireLength.endsWith("Meter")) {
//       updatedWireLength = `${updatedWireLength} Meter`;
//     }
  
//     // Create FormData object to send to the server
//     const formDataToSend = new FormData();
  
//     // Collect form values (including user data and location info)
//     const userId = form.getFieldValue("userId"); // Assuming you are using a form with a userId field
//     const phoneNumber = form.getFieldValue("phoneNumber");
    
//     // Append basic user and location data
//     formDataToSend.append("userId", userId);
//     formDataToSend.append("phoneNumber", phoneNumber);
//     formDataToSend.append("name", formData.name);
//     formDataToSend.append("email", formData.email);
//     formDataToSend.append("state", formData.selectedStateName); // Assuming these fields exist in your formData
//     formDataToSend.append("district", formData.selectedDistrictName);
//     formDataToSend.append("city", formData.selectedCityName);
  
//     // Append pipe and wire data
//     formDataToSend.append("Type", formData.Type); // Ensure Type is appended
//     formDataToSend.append("pipeDiameter", updatedPipeDiameter);
//     formDataToSend.append("pipeLength", updatedPipeLength);
//     formDataToSend.append("wireDiameter", updatedWireDiameter);
//     formDataToSend.append("wireLength", updatedWireLength);
//     formDataToSend.append("quantity", formData.quantity);
//     formDataToSend.append("price", formData.price);
//     formDataToSend.append("description", formData.description);
  
//     // Add images if provided
//     if (formData.images && formData.images.length > 0) {
//       formData.images.forEach((file) => {
//         formDataToSend.append("images", file);
//       });
//     } else {
//       setSnackbarMessage("Please upload at least one image.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//       return;
//     }
  
//     try {
//       const response = await axios.post(
//         `${config.apiURL}/pipeWiresRoute/pipewires`,
//         formDataToSend,
//         {
//           headers: {
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );
  
//       // Handle success
//       setSnackbarMessage("Form submitted successfully!");
//       setSnackbarSeverity("success");
//       setSnackbarOpen(true);
  
//       setFormData(defaultFormData);
//       setFileList([]);  
//     } catch (error) {
//       setSnackbarMessage("Error submitting form.");
//       setSnackbarSeverity("error");
//       setSnackbarOpen(true);
//       console.error("Error submitting form: ", error);
//     }
//   };
  
  
//   const getBase64 = (file) =>
//     new Promise((resolve, reject) => {
//       const reader = new FileReader();
//       reader.readAsDataURL(file);
//       reader.onload = () => resolve(reader.result);
//       reader.onerror = (error) => reject(error);
//     });

//   const inputStyle = { height: "50px" }; 

//   return (
//     <>
//     <Navbar />
//     <div
//       className="container"
//       style={{
//         width: "80%",
//         maxWidth: "1200px",
//         margin: "0 auto",
//         padding: "20px",
//         backgroundColor: "#f9f9f9",
//         borderRadius: "8px",
//         boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
//         marginTop:"100px",
//         marginBottom:"50px",
//       }}
//     >
//       <Title
//         level={1}
//         style={{
//           textAlign: "center",
//           marginBottom: "20px",
//           fontWeight: "700",
//           color: "#333",
//         }}
//       >
//         Pipe & Wire Seller
//       </Title>

//       <Form
//         form={form}
//         layout="vertical"
//         onFinish={handleSubmit}
//         onValuesChange={handleChange}
//         initialValues={formData}
//       >
//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item
//               label="Name"
//               name="name"
//               rules={[{ required: true, message: "Please input your name!" }]}
//             >
//               <Input style={inputStyle} readOnly />
//             </Form.Item>
//           </Col>
//           <Col span={12}>
//             <Form.Item
//               label="Email ID"
//               name="email"
//               rules={[{ required: true, message: "Please input your email!" }]}
//             >
//               <Input type="email" style={inputStyle} readOnly />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item
//               label="Phone Number"
//               name="phoneNumber"
//               rules={[
//                 { required: true, message: "Please input your phone number!" },
//               ]}
//             >
//               <Input type="tel" style={inputStyle} readOnly />
//             </Form.Item>
//           </Col>
//         </Row>

//         {/* State, District, and City Selectors */}
//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item label="State" name="selectedStateId" required>
//               <Select
//                 value={formData.selectedStateId}
//                 onChange={(value) => {
//                   const selectedState = states.find((state) => state.id === value);
//                   setFormData((prev) => ({
//                     ...prev,
//                     selectedStateId: selectedState ? selectedState.id : "",
//                     selectedStateName: selectedState ? selectedState.name : "",
//                     selectedDistrictId: "", // reset district
//                     selectedCityId: "", // reset city
//                   }));
//                 }}
//                 style={inputStyle}
//               >
//                 {states.map((state) => (
//                   <Option key={state.id} value={state.id}>
//                     {state.name}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>

//           <Col span={12}>
//             <Form.Item label="District" name="selectedDistrictId" required>
//               <Select
//                 value={formData.selectedDistrictId}
//                 onChange={(value) => {
//                   const selectedDistrict = districts.find((district) => district.id === value);
//                   setFormData((prev) => ({
//                     ...prev,
//                     selectedDistrictId: selectedDistrict ? selectedDistrict.id : "",
//                     selectedDistrictName: selectedDistrict ? selectedDistrict.name : "",
//                     selectedCityId: "", // reset city
//                   }));
//                 }}
//                 style={inputStyle}
//                 disabled={!formData.selectedStateId}
//               >
//                 {districts.map((district) => (
//                   <Option key={district.id} value={district.id}>
//                     {district.name}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item label="City" name="selectedCityId" required>
//               <Select
//                 value={formData.selectedCityId}
//                 onChange={(value) => {
//                   const selectedCity = cities.find((city) => city.id === value);
//                   setFormData((prev) => ({
//                     ...prev,
//                     selectedCityId: selectedCity ? selectedCity.id : "",
//                     selectedCityName: selectedCity ? selectedCity.name : "",
//                   }));
//                 }}
//                 style={inputStyle}
//                 disabled={!formData.selectedDistrictId}
//               >
//                 {cities.map((city) => (
//                   <Option key={city.id} value={city.id}>
//                     {city.name}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item
//               label="Type"
//               name="Type"
//               rules={[{ required: true, message: "Please select the type!" }]}
//             >
//               <Select
//                 value={formData.Type}
//                 onChange={(value) => handleChange({ Type: value })}
//                 style={inputStyle}
//               >
//                 {["Pipes", "Wires"].map((type) => (
//                   <Option key={type} value={type}>
//                     {type}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>
//           </Col>
//         </Row>

//         {/* Conditional Section: Pipes */}
//         {formData.Type === "Pipes" && (
//           <>
//             <Row gutter={16}>
//               <Col span={12}>
//                 <Form.Item
//                   label="Pipe Type"
//                   name="pipeType"
//                   rules={[
//                     { required: true, message: "Please select the pipe type!" },
//                   ]}
//                 >
//                   <Select
//                     value={formData.pipeType}
//                     onChange={(value) => handleChange({ pipeType: value })}
//                     style={inputStyle}
//                   >
//                     {["Metalic Pipe", "Wiring Pipe", "Plumbing Pipe"].map(
//                       (type) => (
//                         <Option key={type} value={type}>
//                           {type}
//                         </Option>
//                       )
//                     )}
//                   </Select>
//                 </Form.Item>
//               </Col>
//               <Col span={12}>
//                 <Form.Item
//                   label="Pipe Brand"
//                   name="pipeBrand"
//                   rules={[
//                     { required: true, message: "Please input the pipe brand!" },
//                   ]}
//                 >
//                   <Input style={inputStyle} />
//                 </Form.Item>
//               </Col>
//             </Row>

//             <Row gutter={16}>
//               <Col span={12}>
//                 <Form.Item
//                   label="Pipe Diameter"
//                   name="pipeDiameter"
//                   rules={[
//                     { required: true, message: "Please input the pipe diameter!" },
//                   ]}
//                 >
//                   <Input style={inputStyle} />
//                 </Form.Item>
//               </Col>
//               <Col span={12}>
//                 <Form.Item
//                   label="Pipe Length"
//                   name="pipeLength"
//                   rules={[
//                     { required: true, message: "Please input the pipe length!" },
//                   ]}
//                 >
//                   <Input style={inputStyle} />
//                 </Form.Item>
//               </Col>
//             </Row>
//           </>
//         )}

//         {/* Conditional Section: Wires */}
//         {formData.Type === "Wires" && (
//           <>
//             <Row gutter={16}>
//               <Col span={12}>
//                 <Form.Item
//                   label="Wire Type"
//                   name="wireType"
//                   rules={[
//                     { required: true, message: "Please select the wire type!" },
//                   ]}
//                 >
//                   <Select
//                     value={formData.wireType}
//                     onChange={(value) => handleChange({ wireType: value })}
//                     style={inputStyle}
//                   >
//                     {["Electrical Wire", "Communication Wire"].map((type) => (
//                       <Option key={type} value={type}>
//                         {type}
//                       </Option>
//                     ))}
//                   </Select>
//                 </Form.Item>
//               </Col>
//               <Col span={12}>
//                 <Form.Item
//                   label="Wire Brand"
//                   name="wireBrand"
//                   rules={[
//                     { required: true, message: "Please input the wire brand!" },
//                   ]}
//                 >
//                   <Input style={inputStyle} />
//                 </Form.Item>
//               </Col>
//             </Row>

//             <Row gutter={16}>
//               <Col span={12}>
//                 <Form.Item
//                   label="Wire Diameter"
//                   name="wireDiameter"
//                   rules={[
//                     { required: true, message: "Please input the wire diameter!" },
//                   ]}
//                 >
//                   <Input style={inputStyle} />
//                 </Form.Item>
//               </Col>
//               <Col span={12}>
//                 <Form.Item
//                   label="Wire Length"
//                   name="wireLength"
//                   rules={[
//                     { required: true, message: "Please input the wire length!" },
//                   ]}
//                 >
//                   <Input style={inputStyle} />
//                 </Form.Item>
//               </Col>
//             </Row>
//           </>
//         )}

//         <Row gutter={16}>
//           <Col span={12}>
//             <Form.Item
//               label="Quantity"
//               name="quantity"
//               rules={[{ required: true, message: "Please select quantity!" }]}
//             >
//               <Select
//                 value={formData.quantity}
//                 onChange={(value) => handleChange({ quantity: value })}
//                 style={inputStyle}
//               >
//                 {["1 Piece", "2 Pieces", "3 Pieces", "4 Pieces", "5 Pieces"].map(
//                   (quantity) => (
//                     <Option key={quantity} value={quantity}>
//                       {quantity}
//                     </Option>
//                   )
//                 )}
//               </Select>
//             </Form.Item>
//           </Col>
//           <Col span={12}>
//             <Form.Item
//               label="Price"
//               name="price"
//               rules={[{ required: true, message: "Please input the price!" }]}
//             >
//               <Input style={inputStyle} />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={24}>
//             <Form.Item
//               label="Images"
//               name="images"
//               rules={[{ required: true, message: "Please upload images!" }]}
//             >
//               <Upload
//                 listType="picture-card"
//                 fileList={fileList}
//                 onChange={handleUploadChange}
//                 onPreview={handlePreview}
//                 beforeUpload={() => false}
//               >
//                 <div>
//                   <UploadOutlined />
//                   <div style={{ marginTop: 8 }}>Upload</div>
//                 </div>
//               </Upload>
//             </Form.Item>
//           </Col>
//         </Row>

//         <Row gutter={16}>
//           <Col span={24}>
//             <Form.Item
//               label="Description"
//               name="description"
//               rules={[
//                 { required: true, message: "Please input the description!" },
//               ]}
//             >
//               <Input.TextArea style={inputStyle} rows={4} />
//             </Form.Item>
//           </Col>
//         </Row>

//         <Form.Item>
//           <Button type="primary" htmlType="submit" style={{ width: "100%" }}>
//             Submit
//           </Button>
//         </Form.Item>
//       </Form>

//       <Modal
//         visible={previewVisible}
//         title={previewTitle}
//         footer={null}
//         onCancel={() => setPreviewVisible(false)}
//       >
//         <img
//           alt="example"
//           style={{ width: "100%" }}
//           src={previewImage}
//         />
//       </Modal>

//       <Snackbar
//         open={snackbarOpen}
//         autoHideDuration={3000}
//         onClose={handleSnackbarClose}
//       >
//         <Alert
//           onClose={handleSnackbarClose}
//           severity={snackbarSeverity}
//           sx={{ width: "100%" }}
//         >
//           {snackbarMessage}
//         </Alert>
//       </Snackbar>
//     </div>
//     <Footer />
//     </>
//   );
// };

// export default Pipe_wires;
