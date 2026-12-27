import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspHousingTierDayroomIdCodeCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    dayroomId!: string;

    @Field(() => String, {nullable:false})
    code!: string;
}
