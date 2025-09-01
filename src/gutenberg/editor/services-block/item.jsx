import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {BlockControls, InnerBlocks, RichText} from '@wordpress/block-editor';
import {Toolbar} from '@wordpress/components';

import {populateAttributes, URLPicker} from '../../utils';

export const BLOCK_NAME = 'kd/service-item';

const config = {
    title: 'Service Item',
    icon: 'book-alt',
    category: 'layout',
    parent: ['kd/services-items'],
    keywords: ['service'],
    supports: {},
    attributes: {
        instanceId: {type: 'string'},
        blockTitle: {type: 'string'},
        link: {type: 'object'},
    },
    edit(props) {
        populateAttributes({}, props);
        const {setAttributes, attributes} = props;
        const {blockTitle, link} = attributes;

        const divStyle = {
            padding: '15px',
            borderRadius: '15px',
            border: '1px solid #000'
        };
        return (
            <div style={divStyle}>
                <BlockControls>
                    <Toolbar>
                        <URLPicker
                            value={link}
                            onChange={(newLink) => {
                                console.log(newLink);
                                setAttributes({link: newLink})
                            }}
                            onClear={() => setAttributes({link: undefined})}
                        />
                    </Toolbar>
                </BlockControls>
                <RichText
                    tagName='p'
                    key='blockTitle'
                    value={blockTitle}
                    placeholder='Block Title'
                    onChange={(value) => setAttributes({blockTitle: value})}
                />
                <hr/>
                <div>
                    <p>Hidden content: </p>
                    <InnerBlocks
                        template={['core/paragraph']}
                        allowedBlocks={['core/paragraph', 'core/button', 'core/list']}
                    />
                </div>
            </div>
        )
    },
    save: function (props) {
        const {blockTitle, link} = props.attributes;
        console.log(link);
        return (
            <div className={'services-block-item'}>
                {link && link.url ? (
                    <a href={link.url} target={link.target}>
                        <div className="front">
                            <p className="title" dangerouslySetInnerHTML={{__html: blockTitle}} />
                        </div>
                        <div className="back">
                            <p className="title" dangerouslySetInnerHTML={{__html: blockTitle}} />
                            <InnerBlocks.Content />
                        </div>
                    </a>
                ) : (
                    <div>
                        <div className="front">
                            <p className="title" dangerouslySetInnerHTML={{__html: blockTitle}} />
                        </div>
                        <div className="back">
                            <p className="title" dangerouslySetInnerHTML={{__html: blockTitle}} />
                            <InnerBlocks.Content />
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
