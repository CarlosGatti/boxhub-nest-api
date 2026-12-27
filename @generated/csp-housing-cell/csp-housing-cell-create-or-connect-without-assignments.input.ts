import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';
import { Type } from 'class-transformer';
import { CspHousingCellCreateWithoutAssignmentsInput } from './csp-housing-cell-create-without-assignments.input';

@InputType()
export class CspHousingCellCreateOrConnectWithoutAssignmentsInput {

    @Field(() => CspHousingCellWhereUniqueInput, {nullable:false})
    @Type(() => CspHousingCellWhereUniqueInput)
    where!: Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>;

    @Field(() => CspHousingCellCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspHousingCellCreateWithoutAssignmentsInput)
    create!: CspHousingCellCreateWithoutAssignmentsInput;
}
