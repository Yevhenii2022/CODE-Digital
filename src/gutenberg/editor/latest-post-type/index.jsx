import * as React from 'react';
import {registerBlockType} from '@wordpress/blocks';
import {useBlockProps, InspectorControls, InnerBlocks} from '@wordpress/block-editor';
import {TextControl, PanelBody, SelectControl} from '@wordpress/components';
import {useSelect} from '@wordpress/data';

registerBlockType('kd/query-loop', {
	apiVersion: 2,
	title: 'Custom Query Loop',
	category: 'widgets',
	attributes: {
		numberOfPosts: {
			type: 'number',
			default: 1,
		},
		postType: {
			type: 'string',
			default: 'post',
		},
		templateChoice: {
			type: 'string',
			default: 'default',
		},
		webinarTemplateChoice: {
			type: 'string',
			default: 'default',
		},
	},
	edit: ({attributes, setAttributes}) => {
		const blockProps = useBlockProps();
		const {numberOfPosts, postType, templateChoice, webinarTemplateChoice} = attributes;
		const posts = useSelect((select) => {
			return select('core').getEntityRecords('postType', postType, {
				per_page: numberOfPosts,
			});
		}, [numberOfPosts, postType]);
		// Fetch available post types
		const postTypes = useSelect((select) => {
			return select('core').getPostTypes({per_page: -1});
		}, []);
		const postTypeOptions = postTypes && postTypes.map((type) => ({
			label: type.name,
			value: type.slug,
		})).filter((type) => type.value !== 'attachment'); // Exclude 'attachment' post type
		const webinarTemplateOptions = [
			{label: 'Upcoming webinar', value: 'upcoming-webinar'},
			{label: 'Latest webinars', value: 'latest-webinars'},
			{label: 'Simple webinar block', value: 'simple-webinar-block'}
		];
		const templateOptions = [
			{label: 'Default', value: 'default'},
			{label: 'Default without title', value: 'default-without-title'},
			{label: 'Big First Preview', value: 'big-first-preview'}
		];
		return (
			<div {...blockProps}>
				<InspectorControls>
					<PanelBody title="Query Settings">
						<TextControl
							label="Number of Posts"
							value={numberOfPosts}
							onChange={(value) => setAttributes({numberOfPosts: parseInt(value, 10) || 1})}
						/>
						<SelectControl
							label="Post Type"
							value={postType}
							options={postTypeOptions}
							onChange={(value) => setAttributes({postType: value})}
						/>
						{
							postType === 'webinar' ? <SelectControl
								label="Choose Webinar Block Template"
								value={webinarTemplateChoice}
								options={webinarTemplateOptions}
								onChange={(value) => setAttributes({webinarTemplateChoice: value})}
							/> : <SelectControl
								label="Choose Template"
								value={templateChoice}
								options={templateOptions}
								onChange={(value) => setAttributes({templateChoice: value})}
							/>
						}
					</PanelBody>
				</InspectorControls>
				<ul>
					{posts && posts.map((post) => (
						<li key={post.id}>{post.title.rendered}</li>
					))}
				</ul>
				<InnerBlocks template={['core/button']} allowedBlocks={['core/button']}/>
			</div>
		);
	},
	save: () => <InnerBlocks.Content/> // Dynamic block, rendered in PHP.
});
