import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {Button, PanelBody, TextControl} from '@wordpress/components';
import {InspectorControls, MediaUpload, MediaUploadCheck, RichText} from '@wordpress/block-editor';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'klik/case-study'

const config = {
    title: 'Case study',
    icon: 'book-alt',
    category: 'sections',
    parent: ['klik/case-study-wrapper'],
    keywords: ['industry'],
    supports: {},
    attributes: {
        instanceId: {type: 'string'},
        title: {type: 'string'},
        description: {type: 'string'},
        buttonLink: {type: 'string'},
        buttonTitle: {type: 'string', default: 'Learn more'},
        image: {type: 'string'}
    },
    edit(props) {
        populateAttributes({}, props);
        const {attributes, setAttributes} = props;
        const {title, description, buttonLink, buttonTitle, image} = attributes;
        const divStyle = {
            padding: '15px',
            border: '1px solid #0081c9',
            margin: '10px 0',
        };
        return (
            <div style={divStyle}>
                <InspectorControls>
                    <PanelBody title={'Setting'}>
                        {image && <img src={image} alt='Change image' />}
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={(media) => {
                                    setAttributes({
                                        image: media.url
                                    });
                                }}
                                allowedTypes={['image']}
                                value={image}
                                render={({open}) => (
                                    <Button isPrimary onClick={open}>
                                        {image? 'Change image' : 'Upload Image' }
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
        const {title, description, buttonLink, buttonTitle, image} = props.attributes;
        return (
            <div className={'case-block'}>
                <div className="case-image"
                    style={{'background-image': `url('${image}')`}}/>
                <div className="case-text">
                    <h4>{title}</h4>
                    <p className="description">{description}</p>
                    {
                        buttonLink && <a href={'buttonLink'} rel='nofollow noopener noreferrer' target="_blank">
                            {buttonTitle}
                        </a>
                    }
                </div>
            </div>
        );
    }
}

registerBlockType(BLOCK_NAME, config);
