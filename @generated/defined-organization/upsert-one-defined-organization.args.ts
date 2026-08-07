import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateInput } from './defined-organization-create.input';
import { DefinedOrganizationUpdateInput } from './defined-organization-update.input';

@ArgsType()
export class UpsertOneDefinedOrganizationArgs {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateInput)
    create!: DefinedOrganizationCreateInput;

    @Field(() => DefinedOrganizationUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateInput)
    update!: DefinedOrganizationUpdateInput;
}
