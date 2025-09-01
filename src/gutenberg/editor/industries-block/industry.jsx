import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {Button, PanelBody, TextControl} from '@wordpress/components';
import {InspectorControls, MediaUpload, MediaUploadCheck, RichText} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'klik/industry'

import {BLOCK_NAME as PARENT_BLOCK_NAME} from './industries-wrapper';

const config = {
    title: 'Industry',
    icon: 'book-alt',
    category: 'sections',
    parent: [PARENT_BLOCK_NAME],
    keywords: ['industry'],
    supports: {},
    attributes: {
        instanceId: {type: 'string'},
        title: {type: 'string'},
        description: {type: 'string'},
        buttonLink: {type: 'string'},
        buttonTitle: {type: 'string', default: 'Learn more'},
        backgroundImageUrl: {type: 'string'}
    },
    edit(props) {
        populateAttributes({}, props);
        const {attributes, setAttributes} = props;
        const {title, description, buttonLink, buttonTitle, backgroundImageUrl} = attributes;
        const divStyle = {
            padding: '15px',
            border: '1px solid #0081c9',
            margin: '10px 0',
        };
        return (
            <div style={divStyle}>
                <InspectorControls>
                    <PanelBody title={'Setting'}>
                        {backgroundImageUrl && <img src={backgroundImageUrl} alt='Change image' />}
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={(media) => {
                                    setAttributes({
                                        backgroundImageUrl: media.url
                                    });
                                }}
                                title="Hover background image"
                                allowedTypes={['image']}
                                value={backgroundImageUrl}
                                render={({open}) => (
                                    <Button isPrimary onClick={open}>
                                        {backgroundImageUrl? 'Change image' : 'Upload Image' }
                                    </Button>
                                )}
                            />
                        </MediaUploadCheck>
                        <br/>
                        <br/>
                        <TextControl
                            label='Button Link'
                            value={buttonLink}
                            onChange={(value) => setAttributes({buttonLink: value})}
                        />
                        <TextControl
                            label='Button Title'
                            value={buttonTitle}
                            onChange={(value) => setAttributes({buttonTitle: value})}
                        />
                    </PanelBody>
                </InspectorControls>
                <RichText
                    tagName="p"
                    value={title}
                    onChange={(value) => setAttributes({title: value})}
                    placeholder="Title"
                />
                <RichText
                    tagName="description"
                    value={description}
                    onChange={(value) => setAttributes({description: value})}
                    placeholder="Description"
                />
            </div>
        )
    },
    save(props) {
        const {title, description, buttonLink, buttonTitle, backgroundImageUrl} = props.attributes;
        return (
            <div className="industries-wrapper-item">
                <div className="item-background" style={{'--background': `url('${backgroundImageUrl}')`}} />
                <p className="title">{title}</p>
                <p className="description">{description}</p>
                {
                    buttonLink && (
                        <a href={buttonLink} target="_blank" rel="noreferrer noopener"
                            className={'button-text button-text-with-link'}>
                            {buttonTitle}
                        </a>
                    )
                }
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
