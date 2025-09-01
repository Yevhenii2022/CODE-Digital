import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks} from '@wordpress/block-editor';

import {populateAttributes} from '../../utils';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './case-study-item';

export const BLOCK_NAME = 'klik/case-study-wrapper'

const config = {
    title: 'Case study',
    icon: 'buddicons-groups',
    category: 'sections',
    keywords: ['case-study'],
    supports: {},
    attributes: {
        instanceId: {type: 'string'}
    },
    edit(props) {
        populateAttributes({}, props);
        return (
            <InnerBlocks
                allowedBlocks={[CHILDREN_BLOCK_NAME]}
                orientation="horizontal"
                template={[
                    [CHILDREN_BLOCK_NAME, {}],
                ]}
            />
        )
    },
    save() {
        return (
            <div className="section-wrapper-1127 section-case-studies section-case-studies-black-type">
                <InnerBlocks.Content/>
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
