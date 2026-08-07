import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedWhereInput } from './defined-organization-instagram-feed-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramFeedOrderByWithRelationInput } from './defined-organization-instagram-feed-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramFeedWhereUniqueInput } from './defined-organization-instagram-feed-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationInstagramFeedScalarFieldEnum } from './defined-organization-instagram-feed-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationInstagramFeedOrThrowArgs {

    @Field(() => DefinedOrganizationInstagramFeedWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramFeedWhereInput)
    where?: DefinedOrganizationInstagramFeedWhereInput;

    @Field(() => [DefinedOrganizationInstagramFeedOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationInstagramFeedOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationInstagramFeedWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationInstagramFeedWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationInstagramFeedScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationInstagramFeedScalarFieldEnum>;
}
