import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffRequestCreateManyHandoffInput } from './csp-shift-handoff-request-create-many-handoff.input';
import { Type } from 'class-transformer';

@InputType()
export class CspShiftHandoffRequestCreateManyHandoffInputEnvelope {

    @Field(() => [CspShiftHandoffRequestCreateManyHandoffInput], {nullable:false})
    @Type(() => CspShiftHandoffRequestCreateManyHandoffInput)
    data!: Array<CspShiftHandoffRequestCreateManyHandoffInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
