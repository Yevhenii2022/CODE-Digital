import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {InspectorControls, MediaUpload, MediaUploadCheck, RichText} from '@wordpress/block-editor';
import {Button, PanelBody} from '@wordpress/components';
import {populateAttributes} from '../../utils';

export const BLOCK_NAME = 'klik/benefit-item';

registerBlockType(BLOCK_NAME, {
    title: 'Benefit Item',
    icon: 'format-status',
    category: 'design',
    keywords: ['benefit'],
    parent: ['klik/benefits'],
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
        imageUrl: {
            type: 'string',
            default: ''
        },
        imageId: {
            type: 'number'
        },
        title: {type: 'string'},
        description: {type: 'string'}
    },
    edit(props) {
        populateAttributes({}, props);
        const {setAttributes, attributes} = props;
        const {imageUrl, imageId, title, description} = attributes;

        const onSelectImage = (media) => {
            setAttributes({
                imageUrl: media.url,
                imageId: media.id
            });
        };

        return (
            <>
                <InspectorControls>
                    <PanelBody title='Settings'>
                        {imageUrl && <img src={imageUrl} alt='Change image' />}
                        <MediaUploadCheck>
                            <MediaUpload
                                onSelect={onSelectImage}
                                allowedTypes={['image']}
                                value={imageId}
                                render={({open}) => (
                                    <Button isPrimary onClick={open}>
                                        {imageUrl ? 'Change image' : 'Upload Image' }
                                    </Button>
                                )}
                            />
                        </MediaUploadCheck>
                    </PanelBody>
                </InspectorControls>
                <div style={{backgroundImage: imageUrl ? `url(${imageUrl})` : 'none',
                    backgroundSize: 'cover', backgroundPosition: 'center'}}>
                    <div className="content">
                        <RichText
                            tagName='h3'
                            key='title'
                            value={title}
                            placeholder='Title'
                            onChange={(value) => setAttributes({title: value})}
                        />
                        <RichText
                            tagName='p'
                            key='description'
                            value={description}
                            placeholder='Description'
                            onChange={(value) => setAttributes({description: value})}
                        />
                    </div>
                </div>
            </>
        )
    },
    save(props) {
        const {imageUrl, title, description} = props.attributes;
        return (
            <div className='benefits-block revealator-fadein revealator-slideup revealator-once revealator-duration'>
                <div className="benefits-text">
                    <p className="h4" dangerouslySetInnerHTML={{__html: title}}/>
                    <p>{description}</p>
                </div>
                <div className="benefits-img" style={{backgroundImage: imageUrl ? `url(${imageUrl})` : 'none'}}/>
            </div>
        );
    }
});
