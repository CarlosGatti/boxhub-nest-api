import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffUpdateManyMutationInput } from './csp-shift-handoff-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspShiftHandoffWhereInput } from './csp-shift-handoff-where.input';

@ArgsType()
export class UpdateManyCspShiftHandoffArgs {

    @Field(() => CspShiftHandoffUpdateManyMutationInput, {nullable:false})
    @Type(() => CspShiftHandoffUpdateManyMutationInput)
    data!: CspShiftHandoffUpdateManyMutationInput;

    @Field(() => CspShiftHandoffWhereInput, {nullable:true})
    @Type(() => CspShiftHandoffWhereInput)
    where?: CspShiftHandoffWhereInput;
}
