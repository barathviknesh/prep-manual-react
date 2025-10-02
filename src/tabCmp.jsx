import React from "react";





const TabCmp = ({ Tabs =[] }) => {

    const [activeTab, setActiveTab] = React.useState(0);


    return (<>

        <div>
            <h2>Tab Cmp</h2>
            <div style={{ width: "100%", display: "flex", justifyContent: "space-around", padding: "10px" }}>
                {
                    Tabs.map((tab, index) => {
                        return (
                            <button style={{ width: "100%" }}onClick={() => setActiveTab(index)}>{tab?.label}</button>
                        )
                    })
                }
            </div>
            <div style={{ width: "100%" }}>
                {Tabs[activeTab]?.content}
            </div>
        </div>

    </>)



};

export default TabCmp;