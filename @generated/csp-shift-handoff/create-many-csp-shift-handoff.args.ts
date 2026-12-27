import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspShiftHandoffCreateManyInput } from './csp-shift-handoff-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspShiftHandoffArgs {

    @Field(() => [CspShiftHandoffCreateManyInput], {nullable:false})
    @Type(() => CspShiftHandoffCreateManyInput)
    data!: Array<CspShiftHandoffCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
