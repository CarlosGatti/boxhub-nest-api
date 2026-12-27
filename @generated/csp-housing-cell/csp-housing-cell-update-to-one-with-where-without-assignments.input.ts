import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellWhereInput } from './csp-housing-cell-where.input';
import { Type } from 'class-transformer';
import { CspHousingCellUpdateWithoutAssignmentsInput } from './csp-housing-cell-update-without-assignments.input';

@InputType()
export class CspHousingCellUpdateToOneWithWhereWithoutAssignmentsInput {

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    @Type(() => CspHousingCellWhereInput)
    where?: CspHousingCellWhereInput;

    @Field(() => CspHousingCellUpdateWithoutAssignmentsInput, {nullable:false})
    @Type(() => CspHousingCellUpdateWithoutAssignmentsInput)
    data!: CspHousingCellUpdateWithoutAssignmentsInput;
}
