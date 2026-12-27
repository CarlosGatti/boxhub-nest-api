import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingCellCreateInput } from './csp-housing-cell-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspHousingCellArgs {

    @Field(() => CspHousingCellCreateInput, {nullable:false})
    @Type(() => CspHousingCellCreateInput)
    data!: CspHousingCellCreateInput;
}
