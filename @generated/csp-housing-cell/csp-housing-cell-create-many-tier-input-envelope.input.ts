import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspHousingCellCreateManyTierInput } from './csp-housing-cell-create-many-tier.input';
import { Type } from 'class-transformer';

@InputType()
export class CspHousingCellCreateManyTierInputEnvelope {

    @Field(() => [CspHousingCellCreateManyTierInput], {nullable:false})
    @Type(() => CspHousingCellCreateManyTierInput)
    data!: Array<CspHousingCellCreateManyTierInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
