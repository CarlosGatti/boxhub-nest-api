import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspHousingCellTierIdCodeCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    tierId!: string;

    @Field(() => String, {nullable:false})
    code!: string;
}
