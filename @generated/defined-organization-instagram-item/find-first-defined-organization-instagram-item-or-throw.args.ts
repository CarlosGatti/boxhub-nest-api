import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemWhereInput } from './defined-organization-instagram-item-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationInstagramItemOrderByWithRelationInput } from './defined-organization-instagram-item-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationInstagramItemWhereUniqueInput } from './defined-organization-instagram-item-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationInstagramItemScalarFieldEnum } from './defined-organization-instagram-item-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationInstagramItemOrThrowArgs {

    @Field(() => DefinedOrganizationInstagramItemWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationInstagramItemWhereInput)
    where?: DefinedOrganizationInstagramItemWhereInput;

    @Field(() => [DefinedOrganizationInstagramItemOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationInstagramItemOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationInstagramItemWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationInstagramItemWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationInstagramItemScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationInstagramItemScalarFieldEnum>;
}
