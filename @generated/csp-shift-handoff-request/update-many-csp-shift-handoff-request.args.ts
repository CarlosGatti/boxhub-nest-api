import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffRequestUpdateManyMutationInput } from './csp-shift-handoff-request-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffRequestWhereInput } from './csp-shift-handoff-request-where.input';

@ArgsType()
export class UpdateManyCspShiftHandoffRequestArgs {

    @Field(() => CspShiftHandoffRequestUpdateManyMutationInput, {nullable:false})
    @Type(() => CspShiftHandoffRequestUpdateManyMutationInput)
    data!: CspShiftHandoffRequestUpdateManyMutationInput;

    @Field(() => CspShiftHandoffRequestWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffRequestWhereInput)
    where?: CspShiftHandoffRequestWhereInput;
}
