import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffRequestCreateManyRequestInput } from './csp-shift-handoff-request-create-many-request.input';
import { Type } from 'class-transformer';

@InputType()
export class CspShiftHandoffRequestCreateManyRequestInputEnvelope {

    @Field(() => [CspShiftHandoffRequestCreateManyRequestInput], {nullable:false})
    @Type(() => CspShiftHandoffRequestCreateManyRequestInput)
    data!: Array<CspShiftHandoffRequestCreateManyRequestInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
