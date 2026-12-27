import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspShiftHandoffCreateManyAcknowledgedByInput } from './csp-shift-handoff-create-many-acknowledged-by.input';
import { Type } from 'class-transformer';

@InputType()
export class CspShiftHandoffCreateManyAcknowledgedByInputEnvelope {

    @Field(() => [CspShiftHandoffCreateManyAcknowledgedByInput], {nullable:false})
    @Type(() => CspShiftHandoffCreateManyAcknowledgedByInput)
    data!: Array<CspShiftHandoffCreateManyAcknowledgedByInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
