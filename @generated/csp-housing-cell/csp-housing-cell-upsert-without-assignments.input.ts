import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellUpdateWithoutAssignmentsInput } from './csp-housing-cell-update-without-assignments.input';
import { Type } from 'class-transformer';
import { CspHousingCellCreateWithoutAssignmentsInput } from './csp-housing-cell-create-without-assignments.input';
import { CspHousingCellWhereInput } from './csp-housing-cell-where.input';

@InputType()
export class CspHousingCellUpsertWithoutAssignmentsInput {

    @Field(() => CspHousingCellUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspHousingCellUpdateWithoutAssignmentsInput)
    update!: CspHousingCellUpdateWithoutAssignmentsInput;

    @Field(() => CspHousingCellCreateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspHousingCellCreateWithoutAssignmentsInput)
    create!: CspHousingCellCreateWithoutAssignmentsInput;

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    @Type(() => CspHousingCellWhereInput)
    where?: CspHousingCellWhereInput;
}
