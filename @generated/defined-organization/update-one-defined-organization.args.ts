import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateInput } from './defined-organization-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@ArgsType()
export class UpdateOneDefinedOrganizationArgs {

    @Field(() => DefinedOrganizationUpdateInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateInput)
    data!: DefinedOrganizationUpdateInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
