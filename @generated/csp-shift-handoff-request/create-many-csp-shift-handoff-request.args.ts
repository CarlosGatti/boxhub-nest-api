import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffRequestCreateManyInput } from './csp-shift-handoff-request-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspShiftHandoffRequestArgs {

    @Field(() => [CspShiftHandoffRequestCreateManyInput], {nullable:false})
    @Type(() => CspShiftHandoffRequestCreateManyInput)
    data!: Array<CspShiftHandoffRequestCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
