import {useParams} from "react-router-dom";
export default function TryOn(){const {ref}=useParams(); return(<div className="try-container">
<model-viewer src={`/models/${ref}.glb`} camera-controls auto-rotate exposure="1.3" shadow-intensity="1" style={{width:"100vw",height:"100vh",background:"black"}}/>
</div>);}