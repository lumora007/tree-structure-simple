import React, { useState } from 'react';
import treeData from './data.json';
import './index.css'

export default function Tree() {
    const [data, setData] = useState(treeData);

    const renderNode = (node, level = 0) => {
        return (
            <div key={node.name}>
                <div className={`tree-node level-${level}`}>
                    {node.name}
                    <input 
                        type="text" 
                        className="node-input"
                        onKeyPress={(e) => handleAddChild(e, node)}
                        placeholder="Add child..."
                    />
                </div>
                {node.children && node.children.map(child => renderNode(child, level + 1))}
            </div>
        );
    };

    const handleAddChild = (e, parentNode) => {
        if (e.key === 'Enter' && e.target.value.trim()) {
            const newChild = {
                name: e.target.value.trim(),
                children: []
            };
            
            // Create a deep copy of the data and add the new child
            const newData = JSON.parse(JSON.stringify(data));
            const findAndAddChild = (node) => {
                if (node.name === parentNode.name) {
                    node.children.push(newChild);
                    return true;
                }
                for (let child of node.children) {
                    if (findAndAddChild(child)) return true;
                }
                return false;
            };
            
            findAndAddChild(newData);
            setData(newData);
            e.target.value = '';
        }
    };

    return (
        <div className="tree">
            {renderNode(data)}
        </div>
    );
}
