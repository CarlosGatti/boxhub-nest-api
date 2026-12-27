import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingAssignmentUpdateInput } from './csp-housing-assignment-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';

@ArgsType()
export class UpdateOneCspHousingAssignmentArgs {

    @Field(() => CspHousingAssignmentUpdateInput, {nullable:false})
    @Type(() => CspHousingAssignmentUpdateInput)
    data!: CspHousingAssignmentUpdateInput;

    @Field(() => CspHousingAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>;
}
