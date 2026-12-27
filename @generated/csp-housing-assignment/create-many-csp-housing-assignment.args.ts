import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspHousingAssignmentCreateManyInput } from './csp-housing-assignment-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspHousingAssignmentArgs {

    @Field(() => [CspHousingAssignmentCreateManyInput], {nullable:false})
    @Type(() => CspHousingAssignmentCreateManyInput)
    data!: Array<CspHousingAssignmentCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
