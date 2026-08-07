import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedClientWhereUniqueInput } from './defined-client-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedClientCreateWithoutOrganizationInput } from './defined-client-create-without-organization.input';

@InputType()
export class DefinedClientCreateOrConnectWithoutOrganizationInput {

    @Field(() => DefinedClientWhereUniqueInput, {nullable:false})
    @Type(() => DefinedClientWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedClientWhereUniqueInput, 'id'>;

    @Field(() => DefinedClientCreateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedClientCreateWithoutOrganizationInput)
    create!: DefinedClientCreateWithoutOrganizationInput;
}
