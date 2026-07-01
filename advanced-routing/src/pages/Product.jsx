import {Link} from 'react-router-dom';
import Men from './Men.jsx'
import Women from './Women.jsx';
import Kid from './Kids.jsx';
const Product = ()=>{
    return (
        <div>
            <div className='flex justify-center gap-10 text-xl font-bold p-10'>
                <Link to='/product/men'>Men</Link>
                <Link to='/product/women'>Women</Link>
                <Link to='/product/kids'>Kid</Link>
                </div>
            <h1>Product Page</h1>
            </div>
        )
    }
export default Product