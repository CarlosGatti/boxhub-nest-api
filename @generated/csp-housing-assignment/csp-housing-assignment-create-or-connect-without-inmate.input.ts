import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingAssignmentWhereUniqueInput } from './csp-housing-assignment-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingAssignmentCreateWithoutInmateInput } from './csp-housing-assignment-create-without-inmate.input';

@InputType()
export class CspHousingAssignmentCreateOrConnectWithoutInmateInput {

    @Field(() => CspHousingAssignmentWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingAssignmentWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingAssignmentWhereUniqueInput, 'id'>;

    @Field(() => CspHousingAssignmentCreateWithoutInmateInput, {nullable:false})
    @Type(() => CspHousingAssignmentCreateWithoutInmateInput)
    create!: CspHousingAssignmentCreateWithoutInmateInput;
}
