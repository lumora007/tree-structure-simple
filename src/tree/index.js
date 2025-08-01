import React, { useState } from 'react';
import treeData from './data.json';
import './index.css'

export default function Tree() {
    const [data, setData] = useState(treeData);

    const renderNode = (node, level = 0, path = []) => {
        return (
            <div key={`${path.join('-')}-${node.name}`}>
                <div className={`tree-node level-${level}`}>
                    {node.name}
                    <input 
                        type="text" 
                        className="node-input"
                        onKeyPress={(e) => handleAddChild(e, path)}
                        placeholder="Add child..."
                    />
                </div>
                {node.children && node.children.map((child, index) => 
                    renderNode(child, level + 1, [...path, index])
                )}
            </div>
        );
    };

    const handleAddChild = (e, path) => {
        if (e.key === 'Enter' && e.target.value.trim()) {
            const newChild = {
                name: e.target.value.trim(),
                children: []
            };
            
            // Create a deep copy of the data and add the new child
            const newData = JSON.parse(JSON.stringify(data));
            
            // Navigate to the target node using the path
            let targetNode = newData;
            for (let index of path) {
                targetNode = targetNode.children[index];
            }
            
            // Add the new child to the target node
            targetNode.children.push(newChild);
            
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
