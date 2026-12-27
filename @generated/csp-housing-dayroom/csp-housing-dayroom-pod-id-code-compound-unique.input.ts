import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspHousingDayroomPodIdCodeCompoundUniqueInput {

    @Field(() => String, {nullable:false})
    podId!: string;

    @Field(() => String, {nullable:false})
    code!: string;
}
