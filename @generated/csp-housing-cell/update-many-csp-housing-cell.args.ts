import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingCellUpdateManyMutationInput } from './csp-housing-cell-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspHousingCellWhereInput } from './csp-housing-cell-where.input';

@ArgsType()
export class UpdateManyCspHousingCellArgs {

    @Field(() => CspHousingCellUpdateManyMutationInput, {nullable:false})
    @Type(() => CspHousingCellUpdateManyMutationInput)
    data!: CspHousingCellUpdateManyMutationInput;

    @Field(() => CspHousingCellWhereInput, {nullable:true})
    @Type(() => CspHousingCellWhereInput)
    where?: CspHousingCellWhereInput;
}
