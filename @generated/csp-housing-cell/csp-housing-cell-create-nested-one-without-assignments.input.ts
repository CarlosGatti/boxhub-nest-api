import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellCreateWithoutAssignmentsInput } from './csp-housing-cell-create-without-assignments.input';
import { Type } from 'class-transformer';
import { CspHousingCellCreateOrConnectWithoutAssignmentsInput } from './csp-housing-cell-create-or-connect-without-assignments.input';
import { Prisma } from '@prisma/client';
import { CspHousingCellWhereUniqueInput } from './csp-housing-cell-where-unique.input';

@InputType()
export class CspHousingCellCreateNestedOneWithoutAssignmentsInput {

    @Field(() => CspHousingCellCreateWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspHousingCellCreateWithoutAssignmentsInput)
    create?: CspHousingCellCreateWithoutAssignmentsInput;

    @Field(() => CspHousingCellCreateOrConnectWithoutAssignmentsInput, {nullable:true})
    @Type(() => CspHousingCellCreateOrConnectWithoutAssignmentsInput)
    connectOrCreate?: CspHousingCellCreateOrConnectWithoutAssignmentsInput;

    @Field(() => CspHousingCellWhereUniqueInput, {nullable:true})
    @Type(() => CspHousingCellWhereUniqueInput)
    connect?: Prisma.AtLeast<CspHousingCellWhereUniqueInput, 'id' | 'tierId_code'>;
}
