import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './step-item';

export const BLOCK_NAME = 'klik/steps'

const config = {
    title: 'Steps',
    icon: 'buddicons-groups',
    category: 'sections',
    keywords: ['steps'],
    supports: {},
    attributes: {
        instanceId: {type: 'string'},
    },
    edit(props) {
        populateAttributes({}, props);
        const divStyle = {
            padding: '15px',
            border: '1px solid #0081c9',
            margin: '10px 0',
        };
        return (
            <div style={divStyle}>
                <InnerBlocks
                    allowedBlocks={[CHILDREN_BLOCK_NAME]}
                    orientation="horizontal"
                    template={[
                        [CHILDREN_BLOCK_NAME, {}],
                    ]}
                />
            </div>
        )
    },
    save() {
        return (
            <div>
                <div className="container">
                    <InnerBlocks.Content/>
                </div>
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
