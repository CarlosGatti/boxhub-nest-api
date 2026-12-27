import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingCellCreateManyInput } from './csp-housing-cell-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspHousingCellArgs {

    @Field(() => [CspHousingCellCreateManyInput], {nullable:false})
    @Type(() => CspHousingCellCreateManyInput)
    data!: Array<CspHousingCellCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
