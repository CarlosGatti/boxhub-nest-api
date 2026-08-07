import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationOrderByWithRelationInput } from './defined-organization-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationScalarFieldEnum } from './defined-organization-scalar-field.enum';

@ArgsType()
export class FindFirstDefinedOrganizationOrThrowArgs {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => [DefinedOrganizationOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [DefinedOrganizationScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof DefinedOrganizationScalarFieldEnum>;
}
