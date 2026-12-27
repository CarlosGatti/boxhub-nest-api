import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellScalarWhereInput } from './csp-housing-cell-scalar-where.input';
import { Type } from 'class-transformer';
import { CspHousingCellUpdateManyMutationInput } from './csp-housing-cell-update-many-mutation.input';

@InputType()
export class CspHousingCellUpdateManyWithWhereWithoutTierInput {

    @Field(() => CspHousingCellScalarWhereInput, {nullable:false})
    @Type(() => CspHousingCellScalarWhereInput)
    where!: CspHousingCellScalarWhereInput;

    @Field(() => CspHousingCellUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingCellUpdateManyMutationInput)
    data!: CspHousingCellUpdateManyMutationInput;
}
