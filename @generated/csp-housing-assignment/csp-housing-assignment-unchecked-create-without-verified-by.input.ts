import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspHousingAssignmentUncheckedCreateWithoutVerifiedByInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    inmateId!: string;

    @Field(() => String, {nullable:false})
    cellId!: string;

    @Field(() => Date, {nullable:false})
    startedAt!: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    verifiedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;
}
