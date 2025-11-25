import React from 'react';

export default function Skills() {
  return (
    <div className="flex flex-col items-center text-center px-6 py-16">
     <div className="text1">
      <h1>What I Do</h1>
    </div>
    
   <div className="pics1 grid grid-cols-4 gap-6 text-center">
  <div>
    <img src="/html.jpg" alt="HTML" className="rounded-xl shadow-md" />
    <p className="text5">HTML</p>
  </div>

  <div>
    <img src="/css.jpg" alt="CSS" className="rounded-xl shadow-md" />
    <p className="text5">CSS</p>
  </div>

  <div>
    <img src="/js.jpg" alt="JavaScript" className="rounded-xl shadow-md" />
    <p className="text5">JavaScript</p>
  </div>

  <div>
    <img src="/mysql.jpg" alt="MySQL" className="rounded-xl shadow-md" />
    <p className="text5">MySQL</p>
  </div>

   <div>
    <img src="/reactjs.jpg" alt="MySQL" className="rounded-xl shadow-md" />
    <p className="text5">React JS</p>
  </div>
</div>



    </div>
  
  );
}
