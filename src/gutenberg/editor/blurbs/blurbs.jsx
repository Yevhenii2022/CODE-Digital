import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InnerBlocks, InspectorControls} from '@wordpress/block-editor';
import {PanelBody, SelectControl} from '@wordpress/components';

import {populateAttributes} from '../../utils';

import {BLOCK_NAME as CHILDREN_BLOCK_NAME} from './blurb-item';
import './index.scss';

export const BLOCK_NAME = 'klik/blurbs'

const config = {
    title: 'Blurbs block',
    icon: 'editor-help',
    category: 'design',
    keywords: ['image'],
    supports: {
        customClassName: true,
        className: true,
        align: true,
        html: true,
        anchor: true,
        reusable: true,
    },
    attributes: {
        instanceId: {type: 'string'},
        layout: {type: 'string', default: '3-blurbs'}
    },
    edit(props) {
        populateAttributes({}, props);
        const {attributes, setAttributes} = props;

        return (
            <>
                <InspectorControls>
                    <PanelBody title="Layout Settings">
                        <SelectControl
                            label="Number of blocks in row"
                            value={attributes.layout}
                            options={[
                                {label: '3 blocks', value: '3-blurbs'},
                                {label: '4 blocks', value: '4-blurbs'},
                            ]}
                            onChange={(layout) => setAttributes({layout})}
                        />
                    </PanelBody>
                </InspectorControls>
                <InnerBlocks
                    allowedBlocks={[CHILDREN_BLOCK_NAME]}
                    template={[
                        [CHILDREN_BLOCK_NAME, {}],
                    ]}
                />
            </>
        )
    },
    save(props) {
        const {attributes} = props;
        const layoutClass = attributes.layout === '4-blurbs' ? 'section-simple-4-blurbs' : 'section-simple-3-blurbs';

        return (
            <div className='new-why'>
                <div className={`section-wrapper-1127 ${layoutClass}`}>
                    <InnerBlocks.Content />
                </div>
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
