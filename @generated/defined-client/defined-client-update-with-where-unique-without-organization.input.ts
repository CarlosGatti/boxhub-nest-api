import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedClientWhereUniqueInput } from './defined-client-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedClientUpdateWithoutOrganizationInput } from './defined-client-update-without-organization.input';

@InputType()
export class DefinedClientUpdateWithWhereUniqueWithoutOrganizationInput {

    @Field(() => DefinedClientWhereUniqueInput, {nullable:false})
    @Type(() => DefinedClientWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedClientWhereUniqueInput, 'id'>;

    @Field(() => DefinedClientUpdateWithoutOrganizationInput, {nullable:false})
    @Type(() => DefinedClientUpdateWithoutOrganizationInput)
    data!: DefinedClientUpdateWithoutOrganizationInput;
}
