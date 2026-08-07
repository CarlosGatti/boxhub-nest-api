import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { SocialMediaType } from '../prisma/social-media-type.enum';
import { DefinedInstagramMediaCountAggregate } from './defined-instagram-media-count-aggregate.output';
import { DefinedInstagramMediaMinAggregate } from './defined-instagram-media-min-aggregate.output';
import { DefinedInstagramMediaMaxAggregate } from './defined-instagram-media-max-aggregate.output';

@ObjectType()
export class DefinedInstagramMediaGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    instagramIntegrationId!: string;

    @Field(() => String, {nullable:false})
    instagramMediaId!: string;

    @Field(() => SocialMediaType, {nullable:false})
    mediaType!: keyof typeof SocialMediaType;

    @Field(() => String, {nullable:true})
    mediaUrl?: string;

    @Field(() => String, {nullable:true})
    thumbnailUrl?: string;

    @Field(() => String, {nullable:true})
    permalink?: string;

    @Field(() => String, {nullable:true})
    caption?: string;

    @Field(() => Date, {nullable:true})
    instagramCreatedAt?: Date | string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => DefinedInstagramMediaCountAggregate, {nullable:true})
    _count?: DefinedInstagramMediaCountAggregate;

    @Field(() => DefinedInstagramMediaMinAggregate, {nullable:true})
    _min?: DefinedInstagramMediaMinAggregate;

    @Field(() => DefinedInstagramMediaMaxAggregate, {nullable:true})
    _max?: DefinedInstagramMediaMaxAggregate;
}
